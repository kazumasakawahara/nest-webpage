/** スマホで話して残すノートの一覧。画面（NoteApp.astro）は、ここから1冊を選んで動く */
import { TAKUSU, type Book } from './takusu-note';
import { MOSHIMO } from './moshimo-note';

export const BOOKS: Record<string, Book> = { takusu: TAKUSU, moshimo: MOSHIMO };
