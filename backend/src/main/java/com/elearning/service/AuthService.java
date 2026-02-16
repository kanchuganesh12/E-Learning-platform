package com.elearning.service;

import com.elearning.dto.AuthResponse;
import com.elearning.model.User;
import com.elearning.repository.UserRepository;
import com.elearning.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthResponse register(String username, String password) {
        if (userRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("User already exists");
        }
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole("ROLE_STUDENT"); // Default role
        userRepository.save(user);

        String token = jwtUtil.generateToken(username, "ROLE_STUDENT");
        return new AuthResponse(token, "ROLE_STUDENT");
    }

    public AuthResponse login(String username, String password) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(username, password)
        );

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User user = userRepository.findByUsername(username).orElseThrow();
        String token = jwtUtil.generateToken(userDetails.getUsername(), user.getRole());
        return new AuthResponse(token, user.getRole());
    }
    
    // Admin registration for initial setup
    public AuthResponse registerAdmin(String username, String password) {
         if (userRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("User already exists");
        }
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole("ROLE_ADMIN"); 
        userRepository.save(user);

        String token = jwtUtil.generateToken(username, "ROLE_ADMIN");
        return new AuthResponse(token, "ROLE_ADMIN");
    }
}
