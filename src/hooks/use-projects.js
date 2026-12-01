import { useCallback, useEffect, useState } from 'react';
import { fetchProjects } from '../utils/projects.js';

/** 프로젝트 목록 불러오기. status 는 loading | ready | error */
function useProjects() {
  const [state, setState] = useState({ status: 'loading', projects: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;
    fetchProjects()
      .then((projects) => isActive && setState({ status: 'ready', projects }))
      .catch(() => isActive && setState({ status: 'error', projects: [] }));
    return () => {
      isActive = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading', projects: [] });
    setAttempt((count) => count + 1);
  }, []);

  return { ...state, retry };
}

export default useProjects;
