export class ArgumentsParsingError extends Error {
  constructor(err, yargs, ...params) {
    super(...params);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ArgumentsParsingError);
    }

    this.name = "ArgumentsParsingError";

    this.err = err;
    this.yargs = yargs;
  }
}

export class UnknownArgumentsError extends ArgumentsParsingError {
  constructor(args, ...params) {
    super(...params);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, UnknownArgumentsError);
    }

    this.name = "UnknownArgumentsError";

    this.args = args;
  }
}

export class MissingRequiredArgumentsError extends Error {
  constructor(args, ...params) {
    super(...params);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, MissingRequiredArgumentsError);
    }

    this.name = "MissingRequiredArgumentsError";

    this.args = args;
  }
}


export function onFail(msg, err, yargs)  {
  if (msg.match(/Unknown arguments?: ([\w\d]+(,\s)?)+/)) {
    let args = msg.split(': ')[1].split(', ');

    throw new UnknownArgumentsError(args, err, yargs, msg);
  }

  if (msg.match(/Implications failed:\n (\S+ -> \S+)+/)) {
    let matches = msg
      .split(':\n ')[1]
      .matchAll(/(\S+ -> \S+)+/g, '$1,');

    let args = [...matches].map(match => match[0].split(' -> ')[1]);

    throw new MissingRequiredArgumentsError(args, err, yargs, msg);
  }

  throw ArgumentsParsingError(err, yargs, msg);
}
