import { Button, Popconfirm, Tag, message } from 'antd';
import { MdDeleteForever } from 'react-icons/md';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { useAppContext } from '../../contexts/AppContext';
import allSubjects from '../../utils/constants/allSubjects';

function Subjects() {
  const { currentClass, classStudentsData, setClassStudentsData } = useAppContext();

  const selectedClassData = classStudentsData.find((item) => item.class === currentClass);

  const additionalSubjects =
    Array.isArray(selectedClassData?.students) && selectedClassData.students.length > 0
      ? selectedClassData.students[0].additionalSubjects
      : [];

  const removeSubject = (subjectName: string) => {
    setClassStudentsData((prev) =>
      prev.map((item) => {
        if (item.class !== currentClass) {
          return item;
        }

        return {
          ...item,
          students: item.students.map((student) => ({
            ...student,
            additionalSubjects: student.additionalSubjects.filter(
              (subject) => subject.name !== subjectName,
            ),
          })),
        };
      }),
    );

    message.success('Subject has been removed successfully');
  };

  return (
    <div className="w-full">
      <SectionHeader title="Core Subjects" />

      <div className="mb-10 flex flex-wrap gap-3">
        {allSubjects.map((subject) => (
          <Tag key={subject} className="rounded-none px-4 py-1 text-sm">
            {subject}
          </Tag>
        ))}
      </div>

      <SectionHeader title="Additional Subjects" />

      <div className="mt-6 flex flex-wrap gap-4">
        {additionalSubjects.length > 0 ? (
          additionalSubjects.map((subject) => (
            <div
              key={subject.name}
              className="flex h-8 items-center rounded border border-[var(--color-grey)] bg-[var(--color-white)] px-3"
            >
              <span className="text-[14px] font-medium text-[var(--color-black)]">
                {subject.name}
              </span>

              <Popconfirm
                title="Delete this subject. Are you sure?"
                okText="Yes"
                cancelText="No"
                placement="top"
                icon={null}
                onConfirm={() => removeSubject(subject.name)}
              >
                <Button
                  type="text"
                  danger
                  aria-label="Delete Subject"
                  className="ml-2 flex h-5 w-5 items-center justify-center p-0"
                  icon={<MdDeleteForever size={18} />}
                />
              </Popconfirm>
            </div>
          ))
        ) : (
          <div className="mt-16 w-full text-center text-4xl font-semibold text-gray-300">
            No subjects
          </div>
        )}
      </div>
    </div>
  );
}

export default Subjects;
