import { Layout, Menu, Dropdown } from 'antd';
import { DownOutlined, PlusCircleOutlined } from '@ant-design/icons';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { useAppContext } from '../contexts/AppContext';
import allClasses from '../utils/constants/allClasses';
import styles from './AppLayout.module.scss';
import { Button } from 'antd';
import { useState } from 'react';
import AddSubjectModal from '../components/add-subject-form/AddSubjectForm';

const { Header, Sider, Content } = Layout;

function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const { currentClass, setCurrentClass } = useAppContext();

  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);

  const isSubjectsPage = location.pathname === '/subjects';
  const classItems: MenuProps['items'] = allClasses.map((item) => ({
    key: item,
    label: (
      <>
        Class {item}
        <sup>th</sup>
      </>
    ),
  }));

  return (
    <Layout className={styles.layout}>
      <Sider width={230} trigger={null} collapsible={false} className={styles.sider}>
        <div className="flex h-12 items-center justify-center bg-[var(--color-black)] text-lg font-semibold text-[var(--color-white)]">
          School ERP
        </div>

        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={({ key }) => {
            void navigate(key);
          }}
          items={[
            {
              key: '/dashboard',
              label: 'Dashboard',
            },
            {
              key: '/students',
              label: 'Students',
            },
            {
              key: '/subjects',
              label: 'Subjects',
            },
          ]}
        />
      </Sider>

      <Layout>
        <Header className={`${styles.header} flex items-center justify-between px-5`}>
          <Dropdown
            menu={{
              items: classItems,
              onClick: ({ key }) => {
                setCurrentClass(key);
              },
              selectable: true,
              selectedKeys: [`${currentClass}`],
            }}
            trigger={['click']}
            placement="bottomLeft"
            align={{
              offset: [70, 4],
            }}
          >
            <div className="flex cursor-pointer select-none items-center gap-1.5 text-[20px] font-bold text-[var(--color-primary)]">
              <span>
                Class {currentClass}
                <sup className={styles.sup}>th</sup>
              </span>
              <DownOutlined className="text-xs text-[var(--color-primary)]" />
            </div>
          </Dropdown>

          {isSubjectsPage && (
            <Button
              type="primary"
              icon={<PlusCircleOutlined />}
              className="flex h-10 items-center rounded-none px-6 text-[15px] font-semibold"
              onClick={() => setIsSubjectModalOpen(true)}
            >
              Add Subject
            </Button>
          )}
        </Header>

        <Content className="pt-5 pl-6 bg-[var(--color-white)] text-2xl font-semibold text-[var(--color-text-grey)]">
          <Outlet />
        </Content>
      </Layout>

      <AddSubjectModal isOpen={isSubjectModalOpen} onCancel={() => setIsSubjectModalOpen(false)} />
    </Layout>
  );
}

export default AppLayout;
