import { createContext, useContext, useState, type ReactNode } from 'react';

export type SubjectType = {
  name: string;
  marks: number;
};

type StudentDataType = {
  name: string;
  roll_no: string;
  coreSubjects: SubjectType[];
  additionalSubjects: SubjectType[];
};

export type ClassStudentsDataType = {
  class: string;
  students: StudentDataType[];
};

type AppContextType = {
  currentClass: string;
  setCurrentClass: React.Dispatch<React.SetStateAction<string>>;
  classStudentsData: ClassStudentsDataType[];
  setClassStudentsData: React.Dispatch<React.SetStateAction<ClassStudentsDataType[]>>;
};

export const AppContext = createContext<AppContextType>({
  currentClass: '',
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setCurrentClass: () => {},
  classStudentsData: [],
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setClassStudentsData: () => {},
});

type PropsType = {
  children: ReactNode;
};

export function AppContextProvider({ children }: PropsType) {
  const [currentClass, setCurrentClass] = useState<string>('4');
  const [classStudentsData, setClassStudentsData] = useState<ClassStudentsDataType[]>([]);

  return (
    <AppContext.Provider
      value={{
        currentClass,
        setCurrentClass,
        classStudentsData,
        setClassStudentsData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
