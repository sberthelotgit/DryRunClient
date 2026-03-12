import { createContext } from "react";


export const QueryContext = createContext<[string, React.Dispatch<React.SetStateAction<string>>] | undefined>(undefined);