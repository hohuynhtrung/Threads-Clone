import { createContext, useContext } from "react";

export const ColumnContext = createContext(null);

export const useColumnContext = () => useContext(ColumnContext);
