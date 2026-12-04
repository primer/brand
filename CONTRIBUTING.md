## Contributing

We're thrilled that you'd like to contribute to this project. Your help is essential for keeping it great.

## Using the issue tracker

The [issue tracker](https://github.com/primer/brand/issues) is the preferred channel for [bug reports](#bug-reports) and [submitting pull requests](#pull-requests), but please respect the following restrictions:

- Please **do not** use the issue tracker for personal support requests.
- Please **do not** derail or troll issues. Keep the discussion on topic and respect the opinions of others.

## Bug reports

A bug is a _demonstrable and reproducible problem_ that is caused by the code in the repository. Good bug reports are extremely helpful to the project, so thanks!

Guidelines for bug reports:

1. **Use the GitHub issue search** &mdash; check if the issue has already been reported.

1. **Check if the issue has been fixed** &mdash; try to reproduce the bug using the latest `main` branch in the repository. The latest npm release, isn't always the representative version of the code.

1. **Isolate the problem** &mdash; ideally create a isolated example, using a 'vanilla' configuration of your chosen framework. CodeSandbox and StackBlitz offer an easy way to do this.

[Use our issue template to help you report bugs](https://github.com/primer/brand/issues/new?assignees=&labels=bug&template=BUG-REPORT.yml&title=%F0%9F%90%9B+%5BBUG%5D+-+%3Ctitle%3E), if you're confident the bug is still valid.

## Pull requests

Good pull requests are focused in scope and avoid containing code and commits unrelated to the problem or feature you're adding.

**Please ask first** before embarking on any significant pull request (e.g. implementing features, refactoring code, porting to a different language), otherwise you risk spending a lot of time working on something that the project's developers might not want to merge into the project.

### Updating Primer Brand

Please read the [authoring guidelines](contributor-docs/authoring-guidelines.md) for preferred component / codebase authoring conventions.

Agent-led contributions should refer to [AGENTS.md](AGENTS.md).

1. Clone [this repository](https://github.com/primer/brand).
1. Create a new feature branch: `git checkout -b my-handle/my-branch-name`.
1. Configure and install the dependencies: `npm install`
1. Make your changes and commit them.
1. Create a changeset for your changes if your contribution affects distributed code: `npx changeset`
   - See [changesets/changesets](https://github.com/changesets/changesets) for more information.
1. Push your branch and open a pull request. **Please use the supplied pull request template**.
1. Wait for CI tests to complete.
   - If the tests pass, review the results and wait for maintainer review.
   - If the tests fail, review the logs and address any issues.
   - If the builds fail for any other reason (as they occasionally do), they may need to be manually restarted.
1. Pat yourself on the back and wait for your pull request to be reviewed.

Here are a few things you can do that will increase the likelihood of your pull request being accepted:

- Keep your change as focused as possible. If there are multiple changes you would like to make that are not dependent upon each other, consider submitting them as separate pull requests.
- Write a [good commit message](http://tbaggery.com/2008/04/19/a-note-about-git-commit-messages.html).

### Updating docs Figma images

Docs can use frames from the [Brand Interface Guidelines Figma file](https://www.figma.com/design/kc69gOteR1MsL0aQtLdxLW/-Brand--Interface-guidelines) with the `FigmaImage` component:

```mdx
<FigmaImage
  src="https://www.figma.com/design/kc69gOteR1MsL0aQtLdxLW/Brand-Interface-Guidelines?node-id=1804-8382"
  darkModeSrc="https://www.figma.com/design/kc69gOteR1MsL0aQtLdxLW/Brand-Interface-Guidelines?node-id=1804-8383"
  alt="Describe the image"
/>
```

Figma URLs can also be used for the `thumbnail` and `thumbnail_darkMode` frontmatter fields.

To update the generated images locally:

1. Add `FIGMA_ACCESS_TOKEN=...` to `apps/next-docs/.env.local`.
1. Run `npm run figma-images:generate --workspace=apps/next-docs`.

Files in `apps/next-docs/public/images/figma` are generated artifacts. Do not edit, optimize, recompress, rename, replace, or delete the generated images or their manifest directly. Update the Figma references in the docs source and regenerate the files instead.

Commit only the changes produced by the generator. To update the images through GitHub Actions instead, add the `update figma images` label to your pull request.

CI runs `npm run figma-images:validate --workspace=apps/next-docs` to check the Figma URLs and generated files. This command does not require a Figma access token.

### Reviewing fork pull requests

Fork contributions run as untrusted code for dependency installation, builds and tests. Approving CI permits that code to run and should only be done by maintainers after the proposed code has been manually verified.

See GitHub's guidance on [approving fork workflows](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks)

## Releasing a new Primer Brand version

See [RELEASING.md](RELEASING.md) for our release process.

## Resources

- [Using Pull Requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [GitHub Help](https://docs.github.com)

[fork]: https://github.com/primer/brand/fork
[pr]: https://github.com/primer/brand/compare
