import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';

import MainLayout from './layout/MainLayout';
import {
  HomePage,
  JobsPage,
  AddJobPage,
  EditJobPage,
  NotFoundPage,
} from './pages';
import JobPage, { jobLoader } from './pages/JobPage';

const App = () => {
  // Add new job
  const addJob = async (newJob) => {
    try {
      await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newJob),
      });
    } catch (error) {
      console.log('API unavailable, add job skipped');
    }
  };

  // Delete job
  const deleteJob = async (id) => {
    try {
      await fetch(`/api/jobs/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.log('API unavailable, delete job skipped');
    }
  };

  // Update job
  const updateJob = async (job) => {
    try {
      await fetch(`/api/jobs/${job.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(job),
      });
    } catch (error) {
      console.log('API unavailable, update job skipped');
    }
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route
          path="/edit-job/:id"
          element={<EditJobPage updateJobSubmit={updateJob} />}
          loader={jobLoader}
        />
        <Route
          path="jobs/:id"
          element={<JobPage deleteJob={deleteJob} />}
          loader={jobLoader}
        />
        <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;
