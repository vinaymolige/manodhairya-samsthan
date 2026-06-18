package com.manodhairya.samsthanam;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@SuppressWarnings("unused")
public class SpaForwardController {
  @GetMapping({
      "/",
      "/about",
      "/activity",
      "/contact",
      "/donate",
      "/events",
      "/events/**",
      "/gallery",
      "/health",
      "/privacy",
      "/sponsor",
      "/stories",
      "/stories/**",
      "/terms",
      "/volunteer",
      "/auth/login",
      "/admin",
      "/admin/**"
  })
  public String forward() {
    return "forward:/index.html";
  }
}

