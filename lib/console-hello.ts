import { consoleHello } from '../content/console.ts'

/**
 * The inline source for the console greeting. Both routes use the same next/script ID
 * so the greeting runs on first entry and stays deduplicated during client navigation.
 * `<` is escaped so no copy can ever close the surrounding <script> tag.
 */
const message = [...consoleHello.lines, consoleHello.link].join('\n')

export const consoleHelloScript = `console.log(${JSON.stringify(message).replace(/</g, '\\u003c')})`
