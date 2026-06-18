package com.manodhairya.samsthanam.bot;

import java.util.concurrent.atomic.AtomicBoolean;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

@Component
public class SamsthanamBot implements SmartLifecycle {
  private final AtomicBoolean running = new AtomicBoolean(false);

  @Override
  public void start() {
    if (running.compareAndSet(false, true)) {
      System.out.println("Samsthanam bot started");
    }
  }

  @Override
  public void stop() {
    if (running.compareAndSet(true, false)) {
      System.out.println("Samsthanam bot stopped");
    }
  }

  @Override
  public boolean isRunning() {
    return running.get();
  }

  @Override
  public boolean isAutoStartup() {
    return true;
  }

  @Override
  public void stop(Runnable callback) {
    stop();
    callback.run();
  }

  @Override
  public int getPhase() {
    return Integer.MAX_VALUE;
  }
}

