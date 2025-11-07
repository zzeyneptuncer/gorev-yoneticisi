// frontend/src/app/page.tsx
'use client';
import { useState, useEffect, FormEvent } from 'react';

// Task (Görev) arayüzü
interface Task {
  id: number;
  title: string;
  is_completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  
  // YENİ: Form input'u için state
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // --- VERİ ÇEKME (GET) FONKSİYONU ---
  const fetchTasks = () => {
    fetch('http://localhost:3001/api/v1/tasks')
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error("API'den veri çekerken hata:", error));
  };

  // Sayfa yüklendiğinde görevleri çek (GET)
  useEffect(() => {
    fetchTasks();
  }, []);

  // --- YENİ GÖREV EKLEME (POST) FONKSİYONU ---
  const handleAddTask = async (e: FormEvent) => {
    e.preventDefault(); // Formun sayfayı yenilemesini engelle
    if (newTaskTitle.trim() === "") return; // Boşsa gönderme

    const newTaskData = {
      task: {
        title: newTaskTitle,
        is_completed: false
      }
    };

    try {
      const response = await fetch('http://localhost:3001/api/v1/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTaskData),
      });

      if (response.ok) {
        // Başarılı olursa:
        setNewTaskTitle(""); // Input'u temizle
        fetchTasks(); // Listeyi güncellemek için verileri yeniden çek
      } else {
        console.error("Görev oluşturulamadı.");
      }
    } catch (error) {
      console.error("Görev gönderilirken hata:", error);
    }
  };

  // --- RENDER (GÖRÜNÜM) KISMI ---
  return (
    <main style={{ padding: '20px' }}>
      <h1>Yapılacaklar Listesi</h1>

      {/* YENİ FORM (Cypress'in aradığı) */}
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          data-testid="new-task-input" // KIRMIZI testi bu çözecek
          placeholder="Yeni görev ekle..."
        />
        <button type="submit" data-testid="add-task-button">Ekle</button>
      </form>

      <hr style={{ margin: '20px 0' }} />

      {/* GÖREV LİSTESİ (Zaten YEŞİL'di) */}
      <div>
        {tasks.map((task) => (
          <div key={task.id} data-testid="task-item">
            <input type="checkbox" readOnly checked={task.is_completed} />
            <span>{task.title}</span>
          </div>
        ))}
      </div>
    </main>
  );
}