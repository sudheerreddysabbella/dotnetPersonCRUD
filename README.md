# Full stack crud application in .NET 10 and React 19

## Tech stack

- .NET 10 Web APIs (Backend)
- Entity framework core (ORM)
- Sqlite (database)
- React 19 (frontend)
- Lucide react (icons)
- React router (routing)
- React hooks (forms and validation)
- React hot toast (toaster)

## How to run the project

1. Clone the project

```bash
git clone https://github.com/sudheerreddysabbella/dotnetPersonCRUD.git
```

2. Change directory

```bash
cd dotnetPersonCRUD
```

3. Visit .net backend project's directory

```bash
cd Backend/Backend/
```

4. Remove old build outputs and download required dependencies

```bash
dotnet clean
dotnet restore
```

5. Run migrations

```bash
dotnet ef database update
```

6. Run backend project

```bash
dotnet run
```
Keep backend project running. Open a new terminal


7. Visit React frontend project's directory

```bash
cd client
```

8. Install dependencies

```bash
npm i
```

9. Run project
   
```bash
npm run dev
```

Visit `http://localhost:5173` in the browser.

**Note:** If you are running this project on linux, then you might get this error. I got this on linux mint however it was running fine in windows 11 machine. 

```bash
Error: Cannot find module @rollup/rollup-linux-x64-gnu. npm has a bug related to optional dependencies (https://github.com/npm/cli/issues/4828). Please try npm i again after removing both package-lock.json and node_modules directory.
```

You can resolved it, with these steps:

1. Delete the problematic files:

```bash
rm -rf node_modules
rm package-lock.json
```

2. Install dependencies again
 
```bash
npm i
```

3. Run project again with

```bash
npm run dev
```

## Screenshot

![person page screenshot](./screenshot.png)
