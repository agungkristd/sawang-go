package disk

import (
	"reflect"
	"testing"
)

func TestDrivePathsFindsOnlyExternalDrives(t *testing.T) {
	// Taken from the STB with one USB drive attached.
	const mounts = `/dev/block/platform/hi_mci.1/by-name/userdata /data ext4 rw 0 0
/dev/block/vold/8:1 /mnt/sda/sda1 vfat rw 0 0
/dev/fuse /mnt/shell/emulated fuse rw 0 0
/dev/block/vold/8:2 /mnt/sda/sda2 fuseblk rw 0 0
tmpfs /mnt/obb tmpfs rw 0 0
/dev/sdb1 /media/My\040Disk ext4 rw 0 0
/dev/sda1 / ext4 rw 0 0
`
	want := []string{"/mnt/sda/sda1", "/mnt/sda/sda2", "/media/My Disk"}
	if got := drivePaths(mounts); !reflect.DeepEqual(got, want) {
		t.Fatalf("drivePaths = %q, want %q", got, want)
	}
}
