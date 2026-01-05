import { useState, useEffect } from 'react';

const API_URL = 'https://empleabilidadbackend-26e9f25277fe.herokuapp.com/api/courses';

export default function CoursesManagement() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showModal, setShowModal] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [currentCourse, setCurrentCourse] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    status: 1,
    isDeleted: false
  });

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  // Crear curso
  const createCourse = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showMessage('success', '¡Curso creado exitosamente!');
        setShowModal(false);
        resetForm();
        loadCourses();
      } else {
        showMessage('error', 'Error al crear el curso');
      }
    } catch (error) {
      showMessage('error', 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  // Actualizar curso
  const updateCourse = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${currentCourse.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showMessage('success', '¡Curso actualizado exitosamente!');
        setShowModal(false);
        resetForm();
        loadCourses();
      } else {
        showMessage('error', 'Error al actualizar el curso');
      }
    } catch (error) {
      showMessage('error', 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  // Eliminar curso
  const deleteCourse = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este curso?')) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showMessage('success', '¡Curso eliminado exitosamente!');
        loadCourses();
      } else {
        showMessage('error', 'Error al eliminar el curso');
      }
    } catch (error) {
      showMessage('error', 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  // Publicar curso
  const publishCourse = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}/publish`, {
        method: 'PATCH'
      });

      if (response.ok) {
        showMessage('success', '¡Curso publicado exitosamente!');
        loadCourses();
      } else {
        showMessage('error', 'Error al publicar el curso');
      }
    } catch (error) {
      showMessage('error', 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  // Despublicar curso
  const unpublishCourse = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}/unpublish`, {
        method: 'PATCH'
      });

      if (response.ok) {
        showMessage('success', '¡Curso despublicado exitosamente!');
        loadCourses();
      } else {
        showMessage('error', 'Error al despublicar el curso');
      }
    } catch (error) {
      showMessage('error', 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  // Obtener resumen del curso
  const getCourseSummary = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}/summary`);

      if (response.ok) {
        const data = await response.json();
        setSummaryData(data);
        setShowSummary(true);
      } else {
        showMessage('error', 'Error al obtener el resumen');
      }
    } catch (error) {
      showMessage('error', 'Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  // Cargar lista de cursos (simulado - necesitarás un GET endpoint)
  const loadCourses = async () => {
    // Aquí deberías hacer un GET a /api/courses si existe
    // Por ahora solo limpiamos para refrescar
    setCourses([]);
  };

  const openCreateModal = () => {
    setCurrentCourse(null);
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (course) => {
    setCurrentCourse(course);
    setFormData({
      title: course.title,
      status: course.status,
      isDeleted: course.isDeleted
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      status: 1,
      isDeleted: false
    });
    setCurrentCourse(null);
  };

  const handleSubmit = () => {
    if (!formData.title.trim()) {
      showMessage('error', 'El título es requerido');
      return;
    }
    currentCourse ? updateCourse() : createCourse();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Gestión de Cursos</h1>
              <p className="text-gray-600 mt-1">Administra los cursos de tu plataforma</p>
            </div>
            <button
              onClick={openCreateModal}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nuevo Curso
            </button>
          </div>
        </div>

        {/* Mensajes */}
        {message.text && (
          <div className={`p-4 rounded-lg mb-6 ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            <div className="flex items-center">
              {message.type === 'success' ? (
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
              {message.text}
            </div>
          </div>
        )}

        {/* Demo Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Tarjeta de Ejemplo</h2>
          <p className="text-gray-600 mb-4">Esta es una demostración de la interfaz. Los cursos aparecerán aquí una vez que implementes el endpoint GET.</p>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">Curso de Ejemplo</h3>
                <div className="flex gap-2 mt-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">Publicado</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">Activo</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => getCourseSummary(1)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
              >
                Ver Resumen
              </button>
              <button
                onClick={() => openEditModal({ id: 1, title: 'Curso de Ejemplo', status: 1, isDeleted: false })}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
              >
                Editar
              </button>
              <button
                onClick={() => publishCourse(1)}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition"
              >
                Publicar
              </button>
              <button
                onClick={() => unpublishCourse(1)}
                className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-medium transition"
              >
                Despublicar
              </button>
              <button
                onClick={() => deleteCourse(1)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>

        {/* Modal Crear/Editar */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {currentCourse ? 'Editar Curso' : 'Crear Nuevo Curso'}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título del Curso
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    placeholder="Nombre del curso"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estado
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    <option value={0}>Inactivo</option>
                    <option value={1}>Activo</option>
                    <option value={2}>En revisión</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isDeleted"
                    checked={formData.isDeleted}
                    onChange={(e) => setFormData({ ...formData, isDeleted: e.target.checked })}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <label htmlFor="isDeleted" className="ml-2 text-sm text-gray-700">
                    Marcar como eliminado
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`flex-1 py-2 px-4 rounded-lg font-semibold text-white transition ${
                    loading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {loading ? 'Procesando...' : currentCourse ? 'Actualizar' : 'Crear'}
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-semibold transition"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Resumen */}
        {showSummary && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Resumen del Curso</h2>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                  {JSON.stringify(summaryData, null, 2)}
                </pre>
              </div>

              <button
                onClick={() => setShowSummary(false)}
                className="mt-4 w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}