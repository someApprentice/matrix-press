import { resolve } from 'path-browserify';
import { set, has } from 'lodash'

import { fs } from '../fs';

export function touch(args) {
  let params = args.filter(arg => !arg.startsWith('-'));

  if (!params.length) {
    this.echo('touch: missing file operand');
    return;
  }

  for (let param of params) {
    let path = resolve(this.pwd, param);

    let pathObj = path.split('/').filter(s => !!s);

    if (path == '/') {
      continue;
    }

    if (pathObj.length > 1 && !has(fs, pathObj.slice(0, -1))) {
      this.echo(`touch: cannot touch '${param}': No such file or directory`);
      continue;
    }

    set(fs, pathObj, '');
  }
}
