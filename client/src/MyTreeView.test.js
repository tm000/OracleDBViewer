import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import MyTreeView from './MyTreeView';
import { Schema } from './Schema';

function setup() {
  const schema = new Schema();
  Object.assign(schema, { name: 'conn', userid: 'scott', password: 'x', dbname: 'db', role: 'default' });
  schema.tables.push({ name: 'EMP' });
  schema.views.push({ name: 'EMP_VIEW' });
  schema.indexes.push({ name: 'PK_EMP' });
  const executeTableQuery = jest.fn();
  const appendSql = jest.fn();
  render(
    <MyTreeView schemas={[schema]} updateSchema={() => {}}
                appendSql={appendSql} executeTableQuery={executeTableQuery}/>
  );
  // labels are translation keys, because i18n is not initialized here
  for (const label of ['connections', 'conn']) fireEvent.click(screen.getByText(label));
  return { executeTableQuery, appendSql };
}

const waitForClickDelay = () => act(() => { jest.advanceTimersByTime(1000); });

beforeEach(() => {
  jest.useFakeTimers();
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => ({ header: [], body: [] }) }));
});

afterEach(() => {
  jest.useRealTimers();
});

test.each([
  ['tables', 'EMP'],
  ['views', 'EMP_VIEW'],
])('a click on an item of %s runs SELECT once', (group, name) => {
  const { executeTableQuery } = setup();
  fireEvent.click(screen.getByText(group));
  fireEvent.click(screen.getByText(name), { detail: 1 });
  waitForClickDelay();
  expect(executeTableQuery.mock.calls).toEqual([[`SELECT * FROM "${name}"`, 'conn']]);
});

test('a click on an index does not run SELECT', () => {
  const { executeTableQuery } = setup();
  fireEvent.click(screen.getByText('indexes'));
  fireEvent.click(screen.getByText('PK_EMP'), { detail: 1 });
  waitForClickDelay();
  expect(executeTableQuery).not.toHaveBeenCalled();
});

test('a double click appends the name without running SELECT', () => {
  const { executeTableQuery, appendSql } = setup();
  fireEvent.click(screen.getByText('tables'));
  const item = screen.getByText('EMP');
  fireEvent.click(item, { detail: 1 });
  fireEvent.click(item, { detail: 2 });
  fireEvent.doubleClick(item);
  waitForClickDelay();
  expect(executeTableQuery).not.toHaveBeenCalled();
  expect(appendSql.mock.calls).toEqual([['EMP']]);
});

test('objects are listed for the connected user', async () => {
  setup();
  fireEvent.click(screen.getByText('sequences'));
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
  const { sql } = JSON.parse(global.fetch.mock.calls[0][1].body);
  expect(sql).toContain('owner=USER');
  expect(sql).toContain("OBJECT_TYPE = 'SEQUENCE'");
});
