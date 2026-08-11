package com.vivek.library.dto;

import com.vivek.library.enums.Role;

public class LoginResponseDto {
    private String email;
    private String accessToken;
    private Role role;
    public String refreshToken;

    public LoginResponseDto(){

    }
    public LoginResponseDto(String email, String accessToken, Role role,String refreshToken) {
        this.email = email;
        this.accessToken = accessToken;
        this.role = role;
        this.refreshToken=refreshToken;
    }

    public String getEmail() {
        return email;
    }

    public Role getRole() {
        return role;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getRefreshToken() {
        return refreshToken;
    }

    public void setRefreshToken(String refreshToken) {
        this.refreshToken = refreshToken;
    }
}
