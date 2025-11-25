import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Alert,
  Paper,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";
import { ShieldCheck, AlertTriangle } from "lucide-react";

// Generate particles array outside component to avoid render issues
const particles = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 5}s`,
  duration: `${5 + Math.random() * 10}s`,
}));

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#004831", // --color-primary
    },
    secondary: {
      main: "#afca31", // --color-secondary
    },
    background: {
      default: "#1a1a2e",
      paper: "rgba(255, 255, 255, 0.05)",
    },
  },
});

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Fake authentication - email: admin@test.com, password: admin123
    if (
      formData.email === "admin@test.com" &&
      formData.password === "admin123"
    ) {
      localStorage.setItem(
        "user",
        JSON.stringify({ role: "admin", email: formData.email })
      );
      localStorage.setItem("isAuthenticated", "true");
      navigate("/admin/dashboard");
    } else {
      alert(
        "Invalid credentials! Use:\nEmail: admin@test.com\nPassword: admin123"
      );
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #1a1a2e 0%, #3b1e54 50%, #1a1a2e 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated background */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            "& > div": {
              position: "absolute",
              width: "100%",
              height: "100%",
            },
          }}
        >
          <Box
            sx={{
              top: 0,
              left: 0,
              background:
                "radial-gradient(ellipse at top left, rgba(0, 72, 49, 0.2), transparent)",
            }}
          />
          <Box
            sx={{
              bottom: 0,
              right: 0,
              background:
                "radial-gradient(ellipse at bottom right, rgba(175, 202, 49, 0.2), transparent)",
            }}
          />
        </Box>

        {/* Floating particles */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          {particles.map((particle) => (
            <Box
              key={particle.id}
              sx={{
                position: "absolute",
                width: 4,
                height: 4,
                bgcolor: "rgba(147, 51, 234, 0.3)",
                borderRadius: "50%",
                left: particle.left,
                top: particle.top,
                animation: "float linear infinite",
                animationDelay: particle.delay,
                animationDuration: particle.duration,
                "@keyframes float": {
                  "0%, 100%": {
                    transform: "translateY(0) translateX(0)",
                    opacity: 0,
                  },
                  "50%": {
                    opacity: 1,
                  },
                  "100%": {
                    transform: "translateY(-100vh) translateX(50px)",
                    opacity: 0,
                  },
                },
              }}
            />
          ))}
        </Box>

        <Box sx={{ maxWidth: 450, width: "100%", zIndex: 10 }}>
          {/* Logo/Header */}
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
              animation: "fadeIn 0.6s ease-out",
              "@keyframes fadeIn": {
                from: { opacity: 0 },
                to: { opacity: 1 },
              },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 80,
                height: 80,
                background:
                  "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                borderRadius: 4,
                mb: 2,
                boxShadow: "0 20px 40px rgba(0, 72, 49, 0.3)",
              }}
            >
              <ShieldCheck size={40} color="white" />
            </Box>
            <Typography variant="h3" fontWeight="bold" color="white" mb={1}>
              Admin Portal
            </Typography>
            <Typography variant="body1" color="rgba(255, 255, 255, 0.7)">
              Secure access for administrators
            </Typography>
          </Box>

          {/* Login Form */}
          <Paper
            elevation={24}
            sx={{
              p: 4,
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(20px)",
              borderRadius: 4,
              border: "1px solid rgba(255, 255, 255, 0.1)",
              animation: "slideUp 0.6s ease-out 0.2s both",
              "@keyframes slideUp": {
                from: {
                  opacity: 0,
                  transform: "translateY(20px)",
                },
                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            <Box component="form" onSubmit={handleSubmit} noValidate>
              {/* Email Field */}
              <TextField
                fullWidth
                label="Admin Email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="admin@test.com"
                required
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.2)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(147, 51, 234, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#9333ea",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                  },
                }}
              />

              {/* Password Field */}
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="admin123"
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                      >
                        {showPassword ? "👁️" : "👁️‍🗨️"}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2,
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.2)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(147, 51, 234, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#9333ea",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                  },
                }}
              />

              {/* Remember Me */}
              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      color: "rgba(255, 255, 255, 0.7)",
                      "&.Mui-checked": {
                        color: "#9333ea",
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.9)">
                    Keep me signed in
                  </Typography>
                }
                sx={{ mb: 3 }}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  py: 1.5,
                  background:
                    "linear-gradient(90deg, #004831 0%, #afca31 100%)",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  textTransform: "none",
                  borderRadius: 2,
                  boxShadow: "0 10px 30px rgba(0, 72, 49, 0.3)",
                  "&:hover": {
                    background:
                      "linear-gradient(90deg, #003d28 0%, #9ab828 100%)",
                    transform: "scale(1.02)",
                    boxShadow: "0 15px 40px rgba(0, 72, 49, 0.4)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Sign In to Admin
              </Button>
            </Box>

            {/* Demo Credentials */}
            <Alert
              severity="info"
              icon={<Typography>🔑</Typography>}
              sx={{
                mt: 3,
                background: "rgba(0, 72, 49, 0.15)",
                border: "1px solid rgba(0, 72, 49, 0.3)",
                color: "white",
                "& .MuiAlert-message": {
                  width: "100%",
                },
              }}
            >
              <Typography variant="body2" fontWeight="bold" mb={1}>
                Demo Credentials
              </Typography>
              <Typography variant="caption" component="div">
                Email:{" "}
                <code
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  admin@test.com
                </code>
              </Typography>
              <Typography variant="caption" component="div" mt={0.5}>
                Password:{" "}
                <code
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  admin123
                </code>
              </Typography>
            </Alert>

            {/* Security Notice */}
            <Alert
              severity="warning"
              icon={<AlertTriangle size={20} />}
              sx={{
                mt: 2,
                background: "rgba(234, 179, 8, 0.1)",
                border: "1px solid rgba(234, 179, 8, 0.3)",
                color: "rgba(254, 243, 199, 1)",
              }}
            >
              <Typography variant="caption" fontWeight="bold">
                Security Notice
              </Typography>
              <Typography variant="caption" component="div" mt={0.5}>
                Admin access is restricted. All activities are logged and
                monitored.
              </Typography>
            </Alert>

            {/* Back to Client Login */}
            <Typography
              variant="body2"
              textAlign="center"
              mt={3}
              color="rgba(255, 255, 255, 0.9)"
            >
              Not an admin?{" "}
              <Link
                to="/login"
                style={{
                  color: "#afca31",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                Client Login
              </Link>
            </Typography>
          </Paper>

          {/* Footer */}
          <Typography
            variant="caption"
            textAlign="center"
            display="block"
            mt={3}
            color="rgba(255, 255, 255, 0.5)"
          >
            Protected by enterprise-grade security • Encrypted connection
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default AdminLogin;
