package com.vivek.library.dto;

public class RefreshTokenResponseDto {

    private String accessToken;

    public RefreshTokenResponseDto(){

    }
    public RefreshTokenResponseDto(String accessToken) {
        this.accessToken = accessToken;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }
}
