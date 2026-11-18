package net.coxford.status;

import java.io.IOException;
import org.bukkit.plugin.java.JavaPlugin;

/**
 * Serves the online player count over HTTP so coxford.net can show whether the
 * server is up. See StatusServer for what it answers.
 *
 * The count is read on the main thread once a second and handed to the HTTP
 * threads as an immutable snapshot, so they never touch Bukkit themselves.
 */
public final class CoxfordStatus extends JavaPlugin {

  private volatile StatusServer.Snapshot snapshot;
  private StatusServer server;

  @Override
  public void onEnable() {
    saveDefaultConfig();
    String bind = getConfig().getString("bind", "127.0.0.1");
    int port = getConfig().getInt("port", 25580);

    getServer().getScheduler().runTaskTimer(this, () -> snapshot = new StatusServer.Snapshot(
        getServer().getOnlinePlayers().size(),
        getServer().getMaxPlayers(),
        System.currentTimeMillis()), 0L, 20L);

    try {
      server = new StatusServer(bind, port, () -> snapshot);
      server.start();
      getLogger().info("Serving the player count on http://" + bind + ":" + port + "/");
    } catch (IOException e) {
      getLogger().severe("Couldn't listen on " + bind + ":" + port + ": " + e.getMessage());
      getServer().getPluginManager().disablePlugin(this);
    }
  }

  @Override
  public void onDisable() {
    if (server != null) {
      server.stop();
      server = null;
    }
  }
}
