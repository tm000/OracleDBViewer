import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import i18n from './i18n';
import App from './App';

// replace the tree with a button that runs a query
jest.mock('./MyTreeView', () => (props) => (
  <button onClick={() => props.executeTableQuery('sql', 'conn')}>run</button>
));

function runWithResponse(status, body) {
  global.fetch = jest.fn(async () => ({ ok: status === 200, status, json: async () => body }));
  fireEvent.click(screen.getByText('run'));
}

beforeEach(async () => {
  await i18n.changeLanguage('ja');
  localStorage.schemas = JSON.stringify([
    { name: 'conn', userid: 'scott', password: 'x', dbname: 'db', role: 'default' },
  ]);
  window.alert = jest.fn();
});

test('renders the title and the execute button', () => {
  render(<App />);
  expect(screen.getByText('Oracle Database Viewer')).toBeInTheDocument();
  expect(screen.getByText('実行')).toBeInTheDocument();
});

test.each([
  ['ja', { rowcount: 3 }, '3行を処理しました。'],
  ['ja', { rowcount: 0 }, '0行を処理しました。'],
  ['ja', {}, 'SQLを実行しました。'],
  ['en', { rowcount: 3 }, '3 row(s) processed.'],
  ['en', {}, 'Statement executed.'],
])('shows a message for a statement without a result set (%s %j)', async (lang, extra, expected) => {
  await i18n.changeLanguage(lang);
  render(<App />);
  runWithResponse(200, { header: [], body: [], ...extra });
  expect(await screen.findByText(expected)).toBeInTheDocument();
});

test('the message disappears when a query is run', async () => {
  render(<App />);
  runWithResponse(200, { header: [], body: [], rowcount: 1 });
  await screen.findByText('1行を処理しました。');
  runWithResponse(200, { header: ['A'], body: [] });
  await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
});

test('an error is reported without a message', async () => {
  render(<App />);
  runWithResponse(400, { error: ['ORA-00942'] });
  await waitFor(() => expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('ORA-00942')));
  expect(screen.queryByRole('alert')).toBeNull();
});
