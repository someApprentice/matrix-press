import { resolve } from 'path-browserify';
import { get, unset, has, isPlainObject } from 'lodash';

import Yargs from 'yargs/browser';

import { fs } from '../fs';

import { onFail, UnknownArgumentsError } from "../args";

const y = Yargs()
  .version(false)
  .help(false)
  .option('recursive', { alias: ['r', 'R'], boolean: true })
  .option('force', { alias: 'f', boolean: true })
  .strictOptions()
  .fail(onFail);

export function rm(args) {
  try {
    args = y.parse(args);
  } catch(error) {
    if (error instanceof UnknownArgumentsError) {
      let invalidOptions = error.args.map(arg => `'${arg}'`).join(', ');
      this.echo(`rm: invalid option -- ${invalidOptions}`);
      return;
    }

    throw error;
  }

  if (!args._.length) {
    this.echo('rm: missing file operand');
    return;
  }

  for (let param of args._) {
    let path = resolve(this.pwd, param);

    let pathObj = path.split('/').filter(s => !!s);

    if (path != '/' && !has(fs, pathObj)) {
      this.echo(`rm: cannot remove '${param}': No such file or directory`);
      continue;
    }

    if (isPlainObject(get(fs, pathObj, fs)) && !('recursive' in args)) {
      this.echo(`rm: cannot remove '${param}': Is a directory`);
      continue;
    }

    if (path == '/') {
      this.echo("rm: it is dangerous to operate recursively on '/'");
      continue;
    }

    unset(fs, pathObj);
  }
}
