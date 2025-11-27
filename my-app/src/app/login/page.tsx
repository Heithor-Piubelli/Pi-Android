import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "@expo-google-fonts/changa-one/useFonts";
import { ChangaOne_400Regular } from "@expo-google-fonts/changa-one/400Regular";
import { ChangaOne_400Regular_Italic } from "@expo-google-fonts/changa-one/400Regular_Italic";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import UserService from "@/src/models/service/UserService";
import { BASE_URL } from "@/src/config/api";

const { width, height } = Dimensions.get("window");

export default function LoginScreen() {
  const userService = new UserService();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  //const navigation = useNavigation();

  let [fontsLoaded] = useFonts({
    ChangaOne_400Regular,
    ChangaOne_400Regular_Italic,
  });

  if (!fontsLoaded) {
    return null; // Pode substituir por uma tela de loading se quiser
  }

  const handleLogin = async () => {
    try {
      const clientes = await userService.getAll(email, senha);
      console.log(clientes);
      // If the service returns an array of users, treat a non-empty array as a successful login.
      // Otherwise, if the service returns an object with a status field, fall back to that check.
      if (
        Array.isArray(clientes)
          ? clientes.length > 0
          : clientes && (clientes as any).status === "success"
      ) {
        Alert.alert("Login com sucesso");
        router.replace("/(tabs)/home");
      } else {
        Alert.alert("Erro de Login", "Email ou senha inválidos.");
      }
    } catch (error) {
      console.error("Erro ao tentar logar:", error);
      Alert.alert("Erro de Login2", "Ocorreu um erro ao tentar logar.");
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Recuperar Senha",
      "Função de recuperação de senha não implementada."
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>login</Text>
        <Text style={styles.subtitle}>Faça login para continuar</Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        {/* Email Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#666"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#666"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#666"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor="#666"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#666"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Remember Me & Forgot Password */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={styles.rememberContainer}
            onPress={() => setRememberMe(!rememberMe)}
          >
            <View
              style={[styles.checkbox, rememberMe && styles.checkboxActive]}
            >
              {rememberMe && (
                <Ionicons name="checkmark" size={12} color="#0a0a0a" />
              )}
            </View>
            <Text style={styles.rememberText}>Lembrar senha</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={styles.forgotText}>Esqueci minha senha</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/registrar/Registrar")}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>Criar Conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000ff",
    paddingHorizontal: 24,
    width: "100%",
    height: "100%",
  },
  header: {
    marginTop: height * 0.12,
    marginBottom: height * 0.08,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "300",
    color: "#ffffff",
    marginBottom: 8,
    letterSpacing: 1,
    fontFamily: "ChangaOne_400Regular",
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    fontWeight: "300",
    fontFamily: "ChangaOne_400Regular_Italic",
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3f3a3aff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 8,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 50,
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "300",
  },
  eyeIcon: {
    padding: 4,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#444",
    backgroundColor: "#1a1a1a",
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  checkboxActive: {
    backgroundColor: "#ffffff",
    borderColor: "#ffffff",
  },
  rememberText: {
    color: "#888",
    fontSize: 14,
    fontWeight: "300",
  },
  forgotText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "300",
  },
  loginButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  loginButtonText: {
    color: "#0a0a0a",
    fontSize: 20,
    fontWeight: "500",
    letterSpacing: 0.5,
  },
});
