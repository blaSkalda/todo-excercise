import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';

// TODO: dispatch your loadTodos thunk on mount (useEffect + useDispatch)
// so the list is populated from the API when the app loads.

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-4">
        <h1 className="text-center text-3xl font-bold text-slate-800">TODO</h1>
        <TodoForm />
        <FilterBar />
        <TodoList />
      </div>
    </div>
  );
};

export default App;
