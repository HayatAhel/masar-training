import { createContext, useContext } from 'react';
export interface PageMeta { title: string; back?: string }
export const PageMetaContext = createContext<(m: PageMeta) => void>(() => {});
export const usePageMeta = () => useContext(PageMetaContext);
