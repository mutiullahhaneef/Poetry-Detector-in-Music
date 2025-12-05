export function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="text-center md:text-left" data-testid="text-credits">
            Developed by: Sania Memon, Zuhair Shah & Jill Rose under supervision of Dr. Wazir Ali
          </p>
          <p className="text-center font-medium" data-testid="text-tagline">
            For students, researchers and poets
          </p>
          <div className="w-0 md:w-[200px]"></div>
        </div>
      </div>
    </footer>
  );
}
