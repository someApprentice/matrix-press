import { resolve } from 'path-browserify';
import { get, has, isPlainObject } from 'lodash'

import { fs } from '../fs';

export function less(args) {
  let params = args.filter(arg => !arg.startsWith('-'));

  if (!params.length) {
    this.echo('Missing filename');
    return;
  }

  let param = params[0];

  let path = resolve(this.pwd, param);

  let pathObj = path.split('/').filter(s => !!s);

  if (path != '/' && !has(fs, pathObj)) {
    this.echo(`${param}: No such file or directory`);
    return;
  }

  let file = path != '/' ? get(fs, pathObj) : fs;

  if (isPlainObject(file)) {
    this.echo(`${param} is a directory`);
    return;
  }

  this.less(file);
}
