import { resolve } from 'path';
import { set, has, } from 'lodash'

import { fs } from '../fs';

export function mkdir(args) {
  let params = args.filter(arg => !arg.startsWith('-'));

  if (!params.length) {
    this.echo('mkdir: missing operand');
    return;
  }

  for (let param of params) {
    let path = resolve(this.pwd, param);

    let pathObj = path.split('/').filter(s => !!s);

    if (has(fs, pathObj) || path == '/') {
      this.echo(`mkdir: cannot create directory ‘${param}’: File exists`);
      continue;
    }

    set(fs, pathObj, {});
  }
}
