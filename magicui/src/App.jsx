import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Card, CardContent } from "@mui/material";

function App() {
  const [page, setPage] = useState("home");

  const renderContent = () => {
    if (page === "home") {
      return (
        <Card className="mt-4">
          <CardContent>
            <Typography variant="h4">Home Page</Typography>
            <Typography>
              This is a simple Single Page Application using Bootstrap and Material UI.
            </Typography>
          </CardContent>
        </Card>
      );
    }

    if (page === "about") {
      return (
        <Card className="mt-4">
          <CardContent>
            <Typography variant="h4">About Page</Typography>
            <Typography>
              This application dynamically updates content without reloading the page.
            </Typography>
          </CardContent>
        </Card>
      );
    }

    if (page === "contact") {
      return (
        <Card className="mt-4">
          <CardContent>
            <Typography variant="h4">Contact Page</Typography>
            <Typography>
              Email: example@email.com
            </Typography>
          </CardContent>
        </Card>
      );
    }
  };

  return (
    <div>
      {/* Navbar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Simple SPA
          </Typography>

          <Button color="inherit" onClick={() => setPage("home")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => setPage("about")}>
            About
          </Button>
          <Button color="inherit" onClick={() => setPage("contact")}>
            Contact
          </Button>
        </Toolbar>
      </AppBar>

      {/* Page Content */}
      <div className="container">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
