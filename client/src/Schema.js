export function Schemas() {
  this.schemas = [];

  this.loadFromLocalStorage = () => {
    if (localStorage.schemas) {
      // load schemas in localStorge
      let json = JSON.parse(localStorage.schemas);
      this.splice(0, this.length);
      json.forEach((schema) => this.push(Object.assign(new Schema(), schema)));
    }
  };
}
Schemas.prototype = Object.create(Array.prototype);
Schemas.prototype.constructor = Schemas;

export function Schema() {
  this.name = "";
  this.userid = "";
  this.password = "";
  this.dbname = "";
  this.role = "";
  // this.tables = new SchemaObject('tables', 'SELECT TABLE_NAME FROM USER_TABLES');
  // this.views = new SchemaObject('views', 'SELECT VIEW_NAME FROM USER_VIEWS');
  // this.indexes = new SchemaObject('indexes', 'SELECT INDEX_NAME FROM USER_INDEXES');
  // this.sequences = new SchemaObject('sequences', 'SELECT SEQUENCE_NAME FROM USER_SEQUENCES');
  // this.procedures = new SchemaObject('procedures', 'SELECT OBJECT_NAME FROM USER_OBJECTS WHERE OBJECT_TYPE = \'PROCEDURE\'');
  // this.functions = new SchemaObject('functions', 'SELECT OBJECT_NAME FROM USER_OBJECTS WHERE OBJECT_TYPE = \'FUNCTION\'');
  // this.packages = new SchemaObject('packages', 'SELECT OBJECT_NAME FROM USER_OBJECTS WHERE OBJECT_TYPE = \'PACKAGE\'');
  // this.package_bodies = new SchemaObject('package_bodies', 'SELECT OBJECT_NAME FROM USER_OBJECTS WHERE OBJECT_TYPE = \'PACKAGE BODY\'');
  // this.triggers = new SchemaObject('triggers', 'SELECT TRIGGER_NAME FROM USER_TRIGGERS');
  // this.synonyms = new SchemaObject('synonyms', 'SELECT SYNONYM_NAME FROM USER_SYNONYMS');
  this.tables = new SchemaObject(
    "tables",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'TABLE'`,
  );
  this.views = new SchemaObject(
    "views",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'VIEW'`,
  );
  this.indexes = new SchemaObject(
    "indexes",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'INDEX'`,
  );
  this.packages = new SchemaObject(
    "packages",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'PACKAGE'`,
  );
  this.procedures = new SchemaObject(
    "procedures",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'PROCEDURE'`,
  );
  this.functions = new SchemaObject(
    "functions",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'FUNCTION'`,
  );
  this.operators = new SchemaObject(
    "functions",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'OPERATOR'`,
  );
  this.triggers = new SchemaObject(
    "triggers",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'TRIGGER'`,
  );
  this.types = new SchemaObject(
    "types",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'TYPE'`,
  );
  this.sequences = new SchemaObject(
    "sequences",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'SEQUENCE'`,
  );
  this.synonyms = new SchemaObject(
    "synonyms",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'SYNONYM'`,
  );
  this.editions = new SchemaObject(
    "synonyms",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'EDITION'`,
  );
  this.xmlSchemas = new SchemaObject(
    "synonyms",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'XML SCHEMA'`,
  );
  this.schedulers = new SchemaObject(
    "synonyms",
    `SELECT object_name FROM all_objects WHERE owner=USER AND OBJECT_TYPE = 'SCHEDULE'`,
  );

  this.objects = [
    ["tables", this.tables],
    ["views", this.views],
    ["indexes", this.indexes],
    ["packages", this.packages],
    ["procedures", this.procedures],
    ["functions", this.functions],
    ["operators", this.operators],
    ["triggers", this.triggers],
    ["types", this.types],
    ["sequences", this.sequences],
    ["synonyms", this.synonyms],
    ["editions", this.editions],
    ["xmlSchemas", this.xmlSchemas],
    ["schedulers", this.schedulers],
  ];
}

export function SchemaObject(name, selectSql) {
  this.name = name;
  this.selectSql = selectSql;
}
SchemaObject.prototype = Object.create(Array.prototype);
SchemaObject.prototype.constructor = SchemaObject;
