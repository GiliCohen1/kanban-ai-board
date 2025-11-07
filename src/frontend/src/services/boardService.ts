export async function fetchBoard(boardId: string) {
  const res = await fetch(`/api/boards/${boardId}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch board: ${res.status} ${text}`);
  }

  const data = await res.json();

  return {
    grouped: data.grouped ?? {
      todo: [],
      "in-progress": [],
      done: [],
    },
    board: data.board,
  };
}

export async function updateTask(task: any) {
  const res = await fetch(`/api/tasks/${task._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to update task: ${res.status} ${text}`);
  }
  return res.json();
}
