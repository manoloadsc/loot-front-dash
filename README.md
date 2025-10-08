```bash
npm run dev
```


```start back-end
openapi-generator-cli generate -i https://api.loot.cx/api-json -g typescript-axios -o  src/client/api-back --skip-validate-spec
openapi-generator-cli generate -i http://localhost:3002/api-json -g typescript-axios -o  src/client/api-back --skip-validate-spec
```




            {/* Modal de adicionar produto */}
      {/* {modalOpen && !vincularModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="bg-background rounded-2xl shadow-xl p-8 w-[870px] relative border border-foreground/20 flex flex-col min-h-[400px]">
            <button
              className="absolute top-4 right-4 text-2xl font-bold text-foreground/60 hover:text-foreground"
              onClick={() => setModalOpen(false)}
              aria-label="Fechar"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold mb-6">Adicionar produto</h2>
            <div className="flex items-center gap-2 mb-6">
              <input
                type="text"
                placeholder="Pesquise pelo nome..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 rounded-full px-4 py-2 bg-muted text-foreground outline-none border-none"
              />
              <span className="text-xs text-muted-foreground ml-2">{order}</span>
            </div>
            <div className="flex flex-col gap-4">
              {produtosMock
                .filter(p => p.titulo.toLowerCase().includes(search.toLowerCase()))
                .map((produto) => (
                  <div
                    key={produto.id}
                    className="flex items-center gap-4 bg-background border border-foreground/20 rounded-xl px-4 py-3"
                  >
                    <img
                      src={produto.imagem}
                      alt="Produto"
                      className="h-16 w-16 object-cover rounded-md"
                    />
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="font-semibold truncate">{produto.titulo}</span>
                      <span className="text-xs text-muted-foreground mt-1 truncate">{produto.asin} <span className="inline-block align-middle ml-1">📋</span></span>
                    </div>
                    <span className="font-bold text-lg whitespace-nowrap">R${produto.preco}</span>
                    {produto.vinculado ? (
                      <span className="bg-emerald-400 text-black px-4 py-1 rounded-full font-bold text-sm flex items-center gap-2">Vinculado <span className="w-2 h-2 bg-black rounded-full inline-block"></span></span>
                    ) : (
                      <Button className="rounded-full px-4 py-1 font-bold text-sm" onClick={() => setVincularModal(produto)}>Vincular</Button>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      )} */}

      {/* Modal de vincular produto */}
      {/* {modalOpen && vincularModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="bg-background rounded-2xl shadow-xl p-8 w-[870px] w-xl relative border border-foreground/20 flex flex-col min-h-[400px]">
            <button
              className="absolute top-4 right-4 text-2xl font-bold text-foreground/60 hover:text-foreground"
              onClick={() => { setVincularModal(null); setForm({ custo: '', adicionais: '', lote: '', quantidade: '', sku: '' }); }}
              aria-label="Fechar"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold mb-6">Vincular Produto</h2>
            <div className="flex items-center gap-4 bg-background border border-foreground/20 rounded-xl px-4 py-3 mb-6">
              <img
                src={vincularModal.imagem}
                alt="Produto"
                className="h-16 w-16 object-cover rounded-md"
              />
              <div className="flex flex-col flex-1 min-w-0">
                <span className="font-semibold truncate">{vincularModal.titulo}</span>
                <span className="text-xs text-muted-foreground mt-1 truncate">{vincularModal.asin} <span className="inline-block align-middle ml-1">📋</span></span>
              </div>
              <span className="font-bold text-lg whitespace-nowrap">R${vincularModal.preco}</span>
            </div>
            <form className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="flex flex-col flex-1">
                  <label className="text-sm font-semibold mb-1">Custo do Produto</label>
                  <input
                    type="text"
                    name="custo"
                    value={form.custo}
                    onChange={handleFormChange}
                    placeholder="Ex: R$997,00"
                    className="rounded-full px-4 py-2 bg-muted text-foreground outline-none border-none"
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <label className="text-sm font-semibold mb-1">Custos Adicionais</label>
                  <input
                    type="text"
                    name="adicionais"
                    value={form.adicionais}
                    onChange={handleFormChange}
                    placeholder="Ex: R$02,00"
                    className="rounded-full px-4 py-2 bg-muted text-foreground outline-none border-none"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col flex-1">
                  <label className="text-sm font-semibold mb-1">Número do Lote</label>
                  <input
                    type="text"
                    name="lote"
                    value={form.lote}
                    onChange={handleFormChange}
                    placeholder="Ex: Lote 1"
                    className="rounded-full px-4 py-2 bg-muted text-foreground outline-none border-none"
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <label className="text-sm font-semibold mb-1">Quantidade de Compra</label>
                  <input
                    type="text"
                    name="quantidade"
                    value={form.quantidade}
                    onChange={handleFormChange}
                    placeholder="Ex: 50 UN"
                    className="rounded-full px-4 py-2 bg-muted text-foreground outline-none border-none"
                  />
                </div>
              </div>
              <div className="flex flex-col flex-1">
                <label className="text-sm font-semibold mb-1">SKU Interno</label>
                <input
                  type="text"
                  name="sku"
                  value={form.sku}
                  onChange={handleFormChange}
                  placeholder="Ex: Lote 1"
                  className="rounded-full px-4 py-2 bg-muted text-foreground outline-none border-none"
                />
              </div>
              <div className="flex justify-between mt-4 gap-4">
                <Button type="button" className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-2 font-bold" onClick={() => { setVincularModal(null); setForm({ custo: '', adicionais: '', lote: '', quantidade: '', sku: '' }); }}>Cancelar</Button>
                <Button type="button" className="bg-emerald-400 hover:bg-emerald-500 text-black rounded-full px-8 py-2 font-bold" onClick={() => { setVincularModal(null); setModalOpen(false); setForm({ custo: '', adicionais: '', lote: '', quantidade: '', sku: '' }); }}>Vincular</Button>
              </div>
            </form>
          </div>
        </div>
      )} */}