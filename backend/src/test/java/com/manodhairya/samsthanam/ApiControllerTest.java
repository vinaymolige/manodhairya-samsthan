package com.manodhairya.samsthanam;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class ApiControllerTest {
  @Autowired MockMvc mockMvc;

  @Test
  void healthWorks() throws Exception {
    mockMvc.perform(get("/api/v1/health")).andExpect(status().isOk());
  }

  @Test
  void contactWorks() throws Exception {
    mockMvc.perform(post("/api/v1/contact")
        .contentType(MediaType.APPLICATION_JSON)
        .content("{\"name\":\"A\",\"email\":\"a@example.com\",\"phone\":\"1234567\",\"subject\":\"Hello\",\"message\":\"Need help\"}"))
        .andExpect(status().isBadRequest());
  }
}

