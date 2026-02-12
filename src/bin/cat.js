import { resolve } from 'path-browserify';
import { get, has, isPlainObject } from 'lodash'

import { fs } from '../fs';

export function cat(args) {
  let params = args.filter(arg => !arg.startsWith('-'));

  for (let param of params) {
    let path = resolve(this.pwd, param);

    let pathObj = path.split('/').filter(s => !!s);

    if (path != '/' && !has(fs, pathObj)) {
      this.echo(`cat: ${param}: No such file or directory`);
      continue;
    }

    let file = path != '/' ? get(fs, pathObj) : fs;

    if (isPlainObject(file)) {
      this.echo(`cat: ${param} Is a directory`);
      continue;
    }

    this.echo(file);
  }
}
