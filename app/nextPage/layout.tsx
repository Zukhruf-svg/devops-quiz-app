export default function componentLayout({children,}: Readonly<{
    children: React.ReactNode;
  }>) {
    return (<>
          <header className='m-4 p-4 max-w-md mx-auto'>header of another page </header>
          <hr />
          {children}
          <hr />
          <footer className='m-4 p-4 max-w-md mx-auto'>footer of anotherPage</footer>
          </>
    );
  }