import { Suspense } from 'react';
import TaskList from './TaskList';
import Loader from './Loader';

export default async function Home() {
  
  
  return (
    <>
      <Suspense fallback={<Loader/>}>
        <TaskList/>
      </Suspense>
    </>
  );
}
