import { createContext, useState } from "react";

// Create context
export const AddContext = createContext(null);

// Provider component
const AddProvider = ({ children }) => {
  const [data, setData] = useState([]);

  return (
    <AddContext.Provider value={{ data, setData }}>
      {children}
    </AddContext.Provider>
  );
};

export default AddProvider;