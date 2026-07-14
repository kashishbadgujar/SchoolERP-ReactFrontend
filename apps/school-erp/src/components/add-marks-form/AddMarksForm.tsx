import { Button, Form, InputNumber, message, Select } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { SubjectType, useAppContext } from '../../contexts/AppContext';

type FormDataType = {
  student: string;
  subject: string;
  marks: number;
};

const addMarksValidationSchema = yup.object({
  student: yup.string().required('Please select a student.'),

  subject: yup.string().required('Please select a subject.'),

  marks: yup
    .number()
    .typeError('Please enter valid marks and try again.')
    .required('Please enter valid marks and try again.')
    .min(0, 'Marks should be between 0 to 100.')
    .max(100, 'Marks should be between 0 to 100.'),
});

function AddMarksForm() {
  const { currentClass, classStudentsData, setClassStudentsData } = useAppContext();

  const currentClassData = classStudentsData.find((item) => item.class === currentClass);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    resetField,
    formState: { errors },
  } = useForm<FormDataType>({
    resolver: yupResolver(addMarksValidationSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      student: '',
      subject: '',
      marks: 0,
    },
  });

  const selectedStudentRollNo = watch('student');
  const selectedSubject = watch('subject');

  const selectedStudent = currentClassData?.students.find(
    (student) => student.roll_no === selectedStudentRollNo,
  );

  const allStudentSubjects: SubjectType[] = selectedStudent
    ? [...selectedStudent.coreSubjects, ...selectedStudent.additionalSubjects]
    : [];

  const onSubmit = (data: FormDataType) => {
    const student = currentClassData?.students.find((item) => item.roll_no === data.student);

    const existingSubject =
      student?.coreSubjects.find((subject) => subject.name === data.subject) ??
      student?.additionalSubjects.find((subject) => subject.name === data.subject);

    const isEditMode = existingSubject ? existingSubject.marks > 0 : false;

    setClassStudentsData((prev) =>
      prev.map((classItem) => {
        if (classItem.class !== currentClass) {
          return classItem;
        }

        return {
          ...classItem,
          students: classItem.students.map((student) => {
            if (student.roll_no !== data.student) {
              return student;
            }

            return {
              ...student,

              coreSubjects: student.coreSubjects.map((subject) =>
                subject.name === data.subject
                  ? {
                      ...subject,
                      marks: data.marks,
                    }
                  : subject,
              ),

              additionalSubjects: student.additionalSubjects.map((subject) =>
                subject.name === data.subject
                  ? {
                      ...subject,
                      marks: data.marks,
                    }
                  : subject,
              ),
            };
          }),
        };
      }),
    );

    message.success(
      isEditMode ? 'Marks has been updated successfully' : 'Marks has been added successfully',
    );

    reset({
      student: data.student,
      subject: '',
      marks: 0,
    });
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <Form layout="vertical" onFinish={handleSubmit(onSubmit)} className="mt-8 max-w-xl">
      <div className="mb-6 flex items-start">
        <label className="w-40 pt-2 font-medium text-[15px] text-[var(--color-black)]">
          Select a Student:
        </label>

        <Form.Item
          className="mb-0 w-[300px]"
          validateStatus={errors.student ? 'error' : ''}
          help={errors.student?.message}
        >
          <Controller
            name="student"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                className="w-full rounded-none"
                placeholder="Select Student"
                variant="outlined"
                options={
                  currentClassData?.students.map((student) => ({
                    label: student.name,
                    value: student.roll_no,
                  })) ?? []
                }
                onChange={(value) => {
                  field.onChange(value);
                  resetField('subject');
                  resetField('marks');
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      <div className="mb-6 flex items-start">
        <label className="w-40 pt-2 font-medium text-[15px] text-[var(--color-black)]">
          Select a Subject:
        </label>

        <Form.Item
          className="mb-0 w-[300px]"
          validateStatus={errors.subject ? 'error' : ''}
          help={errors.subject?.message}
        >
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                className="w-full rounded-none"
                placeholder="Select Subject"
                variant="outlined"
                options={allStudentSubjects.map((subject) => ({
                  label: subject.name,
                  value: subject.name,
                }))}
                onChange={(value) => {
                  field.onChange(value);

                  if (!selectedStudent) {
                    resetField('marks');
                    return;
                  }

                  const subject =
                    selectedStudent.coreSubjects.find((item) => item.name === value) ??
                    selectedStudent.additionalSubjects.find((item) => item.name === value);

                  if (subject) {
                    setValue('marks', subject.marks);
                  } else {
                    resetField('marks');
                  }
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      {selectedSubject && (
        <>
          <div className="mb-8 flex items-start">
            <label className="w-40 pt-2 font-medium text-[15px] text-[var(--color-black)]">
              <span className="text-red-500">*</span>Marks:
            </label>

            <Form.Item
              className="mb-0 w-[300px]"
              validateStatus={errors.marks ? 'error' : ''}
              help={errors.marks?.message}
            >
              <Controller
                name="marks"
                control={control}
                render={({ field }) => (
                  <InputNumber
                    value={field.value}
                    className="w-[120px] rounded-none"
                    placeholder="Enter marks"
                    controls={false}
                    onChange={(value) => {
                      field.onChange(value);
                    }}
                    onBlur={field.onBlur}
                  />
                )}
              />
            </Form.Item>
          </div>

          <Button type="primary" htmlType="submit" className="w-20 rounded-none">
            Add
          </Button>
        </>
      )}
    </Form>
  );
}

export default AddMarksForm;
