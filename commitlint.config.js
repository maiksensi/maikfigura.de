module.exports = {
  extends: ['@commitlint/config-conventional'],
  // Renovate writes its own '⬆️ Update ...' messages (commitMessagePrefix in renovate.json).
  ignores: [(message) => message.startsWith('⬆️')],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'docs', 'refactor', 'test', 'chore', 'perf', 'ci']],
    'subject-case': [2, 'never', ['start-case', 'pascal-case', 'upper-case']],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
  },
}
