import { resolve } from "path-browserify";
import { get, has, isPlainObject } from 'lodash'

import { fs } from "../fs";

export function cd(args) {
  const HOME = '/home/neo';

  let param = args.length ? args[0] : HOME

  let path = resolve(this.pwd, param);

  let pathObj = path.split('/').filter(s => !!s);

  if (path != '/' && !has(fs, pathObj)) {
    this.echo(`cd: no such file or directory: ${param}`);
    return;
  }

  if (!isPlainObject(get(fs, pathObj, fs))) {
    this.echo(`cd: not a directory: ${param}`);
    return;
  }

  this.pwd = path;
}
