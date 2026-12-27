// Portions (c) Meta Platforms, Inc. and affiliates.
package io.github.iiaymanoe.wildbase;



public class DelegationService extends
        com.meta.androidbrowserhelper.trusted.DelegationService {
    @Override
    public void onCreate() {
        super.onCreate(); registerExtraCommandHandler(new com.meta.androidbrowserhelper.horizonpermissions.PermissionRequestExtraCommandHandler());

        
    }
}

