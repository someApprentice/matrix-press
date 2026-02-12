import { resolve } from "path-browserify";
import { get, has, keys, isPlainObject } from 'lodash'

import { fs } from "../fs";

export function ls(args) {
  let params = args.filter(arg => !arg.startsWith('-'));

  if (!params.length) {
    params.push(this.pwd);
  }

  for (let param of params) {
    let path = resolve(this.pwd, param);

    let pathObj = path.split('/').filter(s => !!s);

    if (path != '/' && !has(fs, pathObj)) {
      this.echo(`ls: cannot  access '${param}': no such file or directory`);
      return;
    }

    let file = get(fs, pathObj, fs);

    let files = isPlainObject(file) ? keys(file) : param;

    if (files.length) {
      this.echo(files);
    }
  }
}
