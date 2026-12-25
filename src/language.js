import { createContext, useContext } from 'react';
import { dict } from './translations.js';

export const Language = createContext(0);

export function useLanguage() {
  const lang = useContext(Language);
  return {
    lang,
    t: (key) => dict[key][lang],
    local: (pair) => pair[lang],
    money: (price) => 'रु ' + price.toLocaleString(lang ? 'ne-NP' : 'en-NP'),
  };
}
