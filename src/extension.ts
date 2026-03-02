import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

    vscode.window.showInformationMessage('Hello World from RepoLens!');

    const disposable = vscode.commands.registerCommand(
        'repo-lens.generateMap',
        () => {
            vscode.window.showInformationMessage(
                'RepoLens is analyzing your codebase...'
            );
        }
    );

    context.subscriptions.push(disposable);
}

export function deactivate() {}