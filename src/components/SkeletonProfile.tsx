

const SkeletonProfile = () => {
  return (
    <div className="w-full flex flex-col gap-6 p-4 md:p-10 animate-pulse">
      {/* Título */}
      <div className="h-8 bg-gray-300 rounded-md w-1/4"></div>
      <div className="h-5 bg-gray-300 rounded-md w-1/2"></div>

      {/* Separator */}
      <div className="h-1 bg-gray-300 rounded-md w-full my-4"></div>

      {/* Foto de Perfil */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4">
        <div className="flex gap-4 items-center">
          <div className="w-24 h-24 rounded-full bg-gray-300"></div>
          <div className="flex flex-col gap-2">
            <div className="h-6 bg-gray-300 rounded-md w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
          </div>
        </div>
        <div className="flex flex-col gap-4 w-full md:flex-row md:w-auto">
          <div className="h-10 bg-gray-300 rounded-md w-full md:w-auto"></div>
          <div className="h-10 bg-gray-300 rounded-md w-full md:w-auto"></div>
        </div>
      </div>

      {/* Separator */}
      <div className="h-1 bg-gray-300 rounded-md w-full my-4"></div>

      {/* Nome Completo */}
      <div className="flex flex-col gap-4 w-full">
        <div className="h-6 bg-gray-300 rounded-md w-1/4"></div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
            <div className="h-10 bg-gray-300 rounded-md w-full"></div>
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
            <div className="h-10 bg-gray-300 rounded-md w-full"></div>
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="h-1 bg-gray-300 rounded-md w-full my-4"></div>

      {/* E-mail */}
      <div className="flex flex-col gap-4 w-full">
        <div className="h-6 bg-gray-300 rounded-md w-1/4"></div>
        <div className="h-10 bg-gray-300 rounded-md w-full"></div>
      </div>

      {/* Separator */}
      <div className="h-1 bg-gray-300 rounded-md w-full my-4"></div>

      {/* Senha */}
      <div className="flex flex-col gap-4 w-full">
        <div className="h-6 bg-gray-300 rounded-md w-1/4"></div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
            <div className="h-10 bg-gray-300 rounded-md w-full"></div>
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
            <div className="h-10 bg-gray-300 rounded-md w-full"></div>
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
            <div className="h-10 bg-gray-300 rounded-md w-full"></div>
          </div>
        </div>
        <div className="h-10 bg-gray-300 rounded-md w-1/4"></div>
      </div>
    </div>
  );
};

export default SkeletonProfile;
