package com.vivek.library.controller;

import com.vivek.library.dto.*;
import com.vivek.library.entity.RefreshToken;
import com.vivek.library.entity.User;
import com.vivek.library.service.JwtService;
import com.vivek.library.service.RefreshTokenService;
import com.vivek.library.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;
    private final RefreshTokenService refreshTokenService;
    private final JwtService jwtService;

    public AuthController(AuthService authService,RefreshTokenService refreshTokenService,JwtService jwtService) {
        this.authService = authService;
        this.refreshTokenService = refreshTokenService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponseDto> register(@Valid @RequestBody RegisterRequestDto dto){
        RegisterResponseDto response= authService.register(dto);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@Valid @RequestBody LoginRequestDto dto){
        LoginResponseDto response=authService.login(dto);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/refresh")
    public ResponseEntity<RefreshTokenResponseDto> refresh(@RequestBody RefreshTokenRequestDto dto){
      String requestToken = dto.getRefreshToken();

        RefreshTokenResponseDto response =authService.refreshAccessToken(dto.getRefreshToken());


        return ResponseEntity.ok(response);

    }
}
