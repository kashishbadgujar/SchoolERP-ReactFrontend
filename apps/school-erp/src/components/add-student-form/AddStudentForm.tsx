import { Button, Form, Input, message } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import allSubjects from '../../utils/constants/allSubjects';
import { ClassStudentsDataType, useAppContext } from '../../contexts/AppContext';
import * as yup from 'yup';

type FormDataType = {
  name: string;
  roll_no: string;
};

const addStudentFormValidationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .matches(/^[A-Za-z ]+$/, 'Student name should contain only alphabets.')
    .required('Please enter student name and try again.'),
  roll_no: yup
    .string()
    .required('Please enter a roll no and try again.')
    .test(
      'duplicate-roll-no',
      'Student with this roll no already exists.',
      (value, testContext) => {
        const { currentClassData } = testContext.options.context as {
          currentClassData: ClassStudentsDataType | undefined;
        };

        if (!value || !currentClassData) {
          return true;
        }

        return !currentClassData.students.some((student) => student.roll_no === value);
      },
    ),
});

function AddStudentForm() {
  const { currentClass, classStudentsData, setClassStudentsData } = useAppContext();
  const currentClassData = Array.isArray(classStudentsData)
    ? classStudentsData.find((item) => {
        return item.class === currentClass;
      })
    : undefined;
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormDataType>({
    resolver: yupResolver(addStudentFormValidationSchema),
    context: {
      currentClassData,
    },
    defaultValues: {
      name: '',
      roll_no: '',
    },
  });

  const onSubmit = (data: FormDataType) => {
    if (currentClass === '') {
      message.error('Please select a class first.');
      return;
    }

    const additionalSubjects = Array.isArray(currentClassData?.students)
      ? (currentClassData.students[0]?.additionalSubjects ?? []).map((subject) => {
          return {
            name: subject.name,
            marks: 0,
          };
        })
      : [];

    if (currentClassData) {
      setClassStudentsData((prev) =>
        prev.map((item) =>
          item.class === currentClass
            ? {
                ...item,
                students: [
                  ...item.students,
                  {
                    ...data,
                    coreSubjects: allSubjects.map((subject) => ({
                      name: subject,
                      marks: 0,
                    })),
                    additionalSubjects,
                  },
                ],
              }
            : item,
        ),
      );
    } else {
      setClassStudentsData((prev) => [
        ...prev,
        {
          class: currentClass,
          students: [
            {
              ...data,
              coreSubjects: allSubjects.map((subject) => ({
                name: subject,
                marks: 0,
              })),
              additionalSubjects,
            },
          ],
        },
      ]);
    }

    message.success('Student has been successfully added.');
    reset();
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <Form layout="vertical" onFinish={handleSubmit(onSubmit)} className="mt-8 max-w-lg">
      <div className="flex items-start mb-6">
        <label className="w-36 pt-2 font-medium">
          <span className="text-red-500">*</span>Student name:
        </label>

        <Form.Item
          className="mb-0"
          validateStatus={errors.name ? 'error' : ''}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter student name" className="w-60" />
            )}
          />
        </Form.Item>
      </div>

      <div className="flex items-start mb-8">
        <label className="w-36 pt-2 font-medium">
          <span className="text-red-500">*</span>Roll No:
        </label>

        <Form.Item
          className="mb-0"
          validateStatus={errors.roll_no ? 'error' : ''}
          help={errors.roll_no?.message}
        >
          <Controller
            name="roll_no"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                className="w-36"
                placeholder="Enter roll no"
                onChange={(e) => field.onChange(e.target.value.replace(/\D/g, ''))}
              />
            )}
          />
        </Form.Item>
      </div>

      <Button type="primary" htmlType="submit" className="w-20">
        Add
      </Button>
    </Form>
  );
}

export default AddStudentForm;
