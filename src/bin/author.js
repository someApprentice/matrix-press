const CONTENT = `
Written by someApp.

https://github.com/someApprentice/matrix-press

February 2026
`;

export function author() {
  this.echo(CONTENT.trim());
}
