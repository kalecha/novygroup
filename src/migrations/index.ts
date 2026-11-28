import * as migration_20261003_110344_hero_schema_update from './20261003_110344_hero_schema_update';

export const migrations = [
  {
    up: migration_20261003_110344_hero_schema_update.up,
    down: migration_20261003_110344_hero_schema_update.down,
    name: '20261003_110344_hero_schema_update'
  },
];
