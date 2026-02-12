import { isArray } from "lodash";

import Yargs from "yargs/browser";

import { MissingRequiredArgumentsError, UnknownArgumentsError, onFail } from "../args";

const API_POSTS_URL = `${WP.API_PATH}wp/v2/posts`;

const NONCE  = WP.NONCE;

const HELP_CONTENT = `
List published posts.

Options:
  --id       print the content of a post with the specified ID; edit the post if the --title and --content options are provided;
  --title    set the title of the post
  --content  set content of the post
  --status   set status of the post
  --help     print this help
`;

const y = Yargs()
  .version(false)
  .help(false)
  .options({
    id: {
      array: false,
      boolean: false,
      number: true,
      describe: 'print the content of a post with the specified ID; edit the post if the --title and --content options are provided;'
    },
    title: {
      array: true,
      boolean: false,
      number: false,
      string: true,
      implies: ['content', 'status'],
      describe: `set the title of the post`
    },
    content: {
      array: true,
      boolean: false,
      number: false,
      string: true,
      implies: [ 'title', 'status'],
      describe: 'set content of the post'
    },
    status: {
      array: false,
      boolean: false,
      number: false,
      string: true,
      choices: [ 'publish', 'future', 'draft', 'pending', 'privae' ],
      default: 'publish',
      describe: `set status of the post`
    },
    help: {
      boolean: true
    }
  })
  .strictOptions()
  .fail(onFail);

function getIndent(posts) {
  if (!isArray(posts)) {
    throw new Error("Posts is not an array.");
  }

  if (!posts.length) {
    throw new Error("Posts is empty");
  }

  return posts
    .slice()
    .sort((a, b) => b.id.toString().length - a.id.toString().length)[0]
    .id
    .toString()
    .length
}

export async function posts(args) {
  try {
    args = y.parse(args);
  } catch(error) {
    if (error instanceof UnknownArgumentsError) {
      let invalidOptions = error.args.join(', ');
      this.echo(`posts: invalid option -- ${invalidOptions}`);
      return;
    }

    if (error instanceof MissingRequiredArgumentsError) {
      let missingOtions = error.args.join(', ');
      this.echo(`posts: missing option -- ${missingOtions}`);
      return;
    }

    this.echo(error.msg)

    throw error;
  }

  if ('help' in args) {
    this.echo(HELP_CONTENT.trim());
    return;
  }

  let settings = {
    url: API_POSTS_URL
  }

  if ('id' in args && args.id) {
    settings.url += `/${args.id}`;
  }

  if ('title' in args && 'content' in args && 'status' in args) {
    if (!args.title) {
      this.echo('posts: missing title argument');
      return;
    }

    if (!args.content) {
      this.echo('posts: missing content argument');
      return;
    }

    if (!args.status) {
      this.echo('posts: missing status argument');
      return;
    }

    settings.method = 'POST';
    settings.headers = {
      'X-WP-Nonce': NONCE
    };
    settings.data = {
      title: args.title.join(" "),
      content: args.content.join(" "),
      status: args.status
    };
  }

  let response;

  try {
    response = await jQuery.ajax(settings);
  } catch(error) {
    if (error.status && error.status == 401) {
      this.echo('posts: unauthenticated');
      return;
    }

    this.echo(`posts: ${error.responseJSON.message}`);

    return;
  }

  if(isArray(response)) {
    if (!response.length) {
      this.echo('posts: no posts yet');
      return;
    }

    let indent = getIndent(response);

    for (let post of response) {
      let id = post.id.toString().padStart(indent);
      let title = post.title.rendered.trim();

      this.echo(`${id}: ${title}`);
    }
  } else {
    let title = response.title.rendered.trim();
    let content = response.content.rendered.trim();

    this.echo(`Title: ${title}\n`);
    this.echo('Content:');
    this.echo(content, { raw: true });
  }
}
