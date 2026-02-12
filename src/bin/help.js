import { keys } from "lodash";

import { bin } from "../terminal";

export function help() {
  let commands = keys(bin).join(', ')

  this.echo(`Avaliable commands: ${commands}`);
}
