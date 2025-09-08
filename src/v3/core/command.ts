// TODO

interface Command {
  execute(): void;
  undo(): void;
}

function defineCommand(command: Command) {
  return command;
}


