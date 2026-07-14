import { Card, Col, Row } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import allClasses from '../../utils/constants/allClasses';
import styles from './Home.module.scss';

function Home() {
  const navigate = useNavigate();

  const { setCurrentClass } = useAppContext();
  const handleCardClick = (item: number) => {
    setCurrentClass(item.toString());
    void navigate('/dashboard');
  };

  return (
    <div className={styles.pageContent}>
      <h1 className={`text-center text-4xl ${styles.title}`}>Enter a Class</h1>

      <div className={styles.cardsContainer}>
        <Row gutter={[80, 40]} justify="center">
          {allClasses.map((item) => (
            <Col key={item} span={8} className="flex justify-center">
              <Card
                className={styles.classCard}
                onClick={() => {
                  handleCardClick(item);
                }}
              >
                <span className={styles.classNumber}>
                  {item}
                  <span className={styles.classSuffix}>th</span>
                </span>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}

export default Home;
