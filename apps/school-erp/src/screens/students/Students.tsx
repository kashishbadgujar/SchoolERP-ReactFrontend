import { Tabs } from 'antd';
import AddStudentForm from '../../components/add-student-form/AddStudentForm';
import AddMarksForm from '../../components/add-marks-form/AddMarksForm';
import styles from './Students.module.scss';

function Students() {
  return (
    <div className={`w-full pt-1 pl-2 ${styles.studentsTabs}`}>
      <Tabs
        defaultActiveKey="add_student"
        items={[
          {
            key: 'add_student',
            label: 'Add Student',
            children: <AddStudentForm />,
          },
          {
            key: 'add_marks',
            label: 'Add Marks',
            children: <AddMarksForm />,
          },
        ]}
      />
    </div>
  );
}

export default Students;
