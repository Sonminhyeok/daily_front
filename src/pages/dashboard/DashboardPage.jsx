import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { bodyRecordService } from '../../services/bodyRecordService';
import './Dashboard.css';

function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [recentRecords, setRecentRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const currentUser = authService.getCurrentUser();
      setUser(currentUser);

      // 통계 조회
      const statsData = await bodyRecordService.getStats();
      setStats(statsData);

      // 최근 5개 기록 조회
      const records = await bodyRecordService.getAllRecords();
      setRecentRecords(records.slice(0, 5));
    } catch (error) {
      console.error('대시보드 데이터 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getWeightChangeText = (change) => {
    if (!change) return '변화 없음';
    const absChange = Math.abs(change);
    if (change > 0) return `+${absChange.toFixed(1)}kg 증가`;
    if (change < 0) return `${absChange.toFixed(1)}kg 감량`;
    return '변화 없음';
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <h1>Daily</h1>
        <div className="nav-right">
          <span className="user-name">{user?.name}님</span>
          <button onClick={handleLogout} className="btn-logout">로그아웃</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h2>안녕하세요, {user?.name}님! 👋</h2>
          <p>오늘도 건강한 하루 되세요</p>
        </div>

        {/* 통계 카드 */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">⚖️</div>
            <div className="stat-content">
              <h3>현재 체중</h3>
              {stats?.currentWeight ? (
                <>
                  <p className="stat-value">{stats.currentWeight}kg</p>
                  <span className="stat-date">{formatDate(stats.currentDate)}</span>
                </>
              ) : (
                <p className="stat-empty">기록 없음</p>
              )}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>체중 변화</h3>
              {stats?.weightChange !== null && stats?.weightChange !== undefined ? (
                <>
                  <p className={`stat-value ${stats.weightChange < 0 ? 'decrease' : 'increase'}`}>
                    {getWeightChangeText(stats.weightChange)}
                  </p>
                  <span className="stat-date">시작: {stats.startWeight}kg</span>
                </>
              ) : (
                <p className="stat-empty">기록 부족</p>
              )}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h3>최고/최저</h3>
              {stats?.maxWeight && stats?.minWeight ? (
                <>
                  <p className="stat-value-small">
                    최고: {stats.maxWeight}kg
                  </p>
                  <p className="stat-value-small">
                    최저: {stats.minWeight}kg
                  </p>
                </>
              ) : (
                <p className="stat-empty">기록 없음</p>
              )}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🗓️</div>
            <div className="stat-content">
              <h3>총 기록</h3>
              <p className="stat-value">{stats?.totalRecords || 0}일</p>
              {stats?.startDate && (
                <span className="stat-date">{formatDate(stats.startDate)} 시작</span>
              )}
            </div>
          </div>
        </div>

        {/* 최근 기록 */}
        <div className="recent-section">
          <div className="section-header">
            <h3>최근 기록</h3>
            <button 
              onClick={() => navigate('/body-records')} 
              className="btn-view-all"
            >
              전체 보기
            </button>
          </div>

          {recentRecords.length > 0 ? (
            <div className="records-list">
              {recentRecords.map((record) => (
                <div key={record.id} className="record-item">
                  <div className="record-date">{formatDate(record.recordDate)}</div>
                  <div className="record-weight">{record.weight}kg</div>
                  {record.memo && <div className="record-memo">{record.memo}</div>}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>아직 기록이 없습니다</p>
              <button 
                onClick={() => navigate('/body-records/new')} 
                className="btn-primary"
              >
                첫 기록 추가하기
              </button>
            </div>
          )}
        </div>

        {/* 빠른 액션 버튼 */}
        <div className="quick-actions">
          <button 
            onClick={() => navigate('/body-records/new')} 
            className="action-btn primary"
          >
            ➕ 오늘 체중 기록
          </button>
          <button 
            onClick={() => navigate('/body-records')} 
            className="action-btn secondary"
          >
            📋 전체 기록 보기
          </button>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
