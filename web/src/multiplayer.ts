/// <reference types="vite/client" />
/** Koneksi SpacetimeDB opt-in; permainan lokal tetap menjadi mode baku. */
export async function connectOptionalMultiplayer(): Promise<boolean> {
  const uri = import.meta.env.VITE_SPACETIMEDB_URI as string | undefined;
  const moduleName = import.meta.env.VITE_SPACETIMEDB_MODULE as string | undefined;
  if (!uri || !moduleName) return false;
  try {
    // Bindings bertipe dibuat dari modul SpacetimeDB yang telah dipublikasikan.
    const generated = import.meta.glob('./module_bindings/index.ts', { eager: true });
    const bindings = generated['./module_bindings/index.ts'] as any;
    if (!bindings?.DbConnection) throw new Error('Bindings modul belum dibuat dengan CLI spacetime.');
    bindings.DbConnection.builder()
      .withUri(uri)
      .withDatabaseName(moduleName)
      .onConnect(() => console.info('SpacetimeDB tersambung.'))
      .onConnectError((_ctx: unknown, error: unknown) => console.warn('SpacetimeDB belum tersedia; progres lokal tetap aktif.', error))
      .onDisconnect(() => console.info('SpacetimeDB terputus; progres lokal tetap aktif.'))
      .build();
    return true;
  } catch (error) {
    console.warn('Mode lokal aktif karena koneksi multiplayer gagal.', error);
    return false;
  }
}
