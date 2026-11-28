import type { Config } from 'jest';

const config: Config = {

  roots: ['<rootDir>/backend/__tests__'],
  transform: {
    '^.+\\.ts?$': 'ts-jest'
  },
    testRegex: '.*.(test|spec).(ts)?$',
    moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  
  verbose: true,
};

export default config;
