import 'jquery.terminal';
import 'jquery.terminal/js/less.js';
import 'jquery.terminal/css/jquery.terminal.min.css';

import { posts } from './bin/posts';
import { matrix } from './bin/matrix';
import { author } from './bin/author';
import { echo } from './bin/echo';
import { pwd } from './bin/pwd';
import { ls } from './bin/ls';
import { cd } from './bin/cd';
import { mkdir } from './bin/mkdir';
import { touch } from './bin/touch';
import { rm } from './bin/rm';
import { cat } from './bin/cat';
import { less } from './bin/less';
import { help } from './bin/help';

import { exploit } from './trinity';

export const bin = {
  posts,
  matrix,
  author,
  echo,
  pwd,
  ls,
  cd,
  mkdir,
  touch,
  rm,
  cat,
  less,
  help
};

const options = {
  greetings: false,
};

async function interpreter(command) {
  if (!command) {
    return;
  }

  let split = command.trim().split(' ');

  let name = split[0]
  let args = split.slice(1);

  if (!(name in bin)) {
    this.echo(`command not found: ${name}`);
    return;
  }

  await bin[name].call(this, args);
}

export const term = jQuery('#terminal').terminal(interpreter, options);

Object.defineProperty(term, '_pwd', {
  value: '/',
  writable: true
});

Object.defineProperty(term, 'pwd', {
  get() {
    return this._pwd;
  },
  set(path) {
    this._pwd = path;
    this.set_prompt(`${path} > `);
  }
});

exploit();
